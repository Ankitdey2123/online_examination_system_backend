import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";

export const attemptTest = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = (req as any).user;

    if (!user) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const userId = user.id;
    const { examId, answers } = req.body;

    if (!examId || !answers || !Array.isArray(answers)) {
      res.status(400).json({ message: "Invalid request data" });
      return;
    }

    const result: any[] = [];
    let score = 0;

    await prisma.$transaction(async (tx) => {

      const exam = await tx.exam.findUnique({
        where: { id: examId },
        include: {
          questions: {
            include: { options: true },
          },
        },
      });

      if (!exam) {
        throw new Error("Exam not found");
      }

      const existingAttempt = await tx.attempt.findUnique({
        where: {
          userId_examId: { userId, examId },
        },
      });

      if (existingAttempt) {
        throw new Error("You already attempted this exam");
      }

      const attempt = await tx.attempt.create({
        data: { userId, examId },
      });

      const answerData = answers.map((ans: any) => {

        const question = exam.questions.find(q => q.id === ans.questionId);

        if (!question) {
          throw new Error(`Invalid questionId: ${ans.questionId}`);
        }

        const correctOption = question.options.find(opt => opt.isCorrect);

        const isCorrect = correctOption?.id === ans.optionId;

        if (isCorrect) score++;

        result.push({
          questionId: ans.questionId,
          selectedOptionId: ans.optionId,
          correctOptionId: correctOption?.id,
          isCorrect,
        });

        return {
          attemptId: attempt.id,
          questionId: ans.questionId,
          optionId: ans.optionId,
        };
      });

      await tx.answer.createMany({ data: answerData });

      await tx.attemptQuestion.createMany({
        data: answers.map((ans: any) => ({
          attemptId: attempt.id,
          questionId: ans.questionId,
        })),
        skipDuplicates: true,
      });

      await tx.attempt.update({
        where: { id: attempt.id },
        data: { score },
      });
    });

    res.status(200).json({
      success: true,
      message: "Exam submitted successfully",
      score,
      result,
    });

  } catch (error: any) {
    res.status(500).json({
      message: error.message || "Error in attempting exam",
    });
  }
};


export const userAlreadyAttemptTest = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {

    const user = (req as any).user;

    // check user
    if (!user) {
      res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
      return;
    }

    const userId = user.id;

    // get all exams with attempt status
    const exams = await prisma.exam.findMany({
      where: {
        isDeleted: false,
        isPublished: true
      },
      select: {
        id: true,
        title: true,
        totalMarks: true,
        duration: true,

        attempts: {
          where: {
            userId: userId
          },
          select: {
            id: true
          }
        }
      }
    });

    // format response
    const formattedExams = exams.map((exam) => ({
      id: exam.id,
      title: exam.title,
      totalMarks: exam.totalMarks,
      duration: exam.duration,

      alreadyAttempted: exam.attempts.length > 0
    }));

    res.status(200).json({
      success: true,
      message: "Exam attempt status fetched successfully",
      data: formattedExams
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error checking attempt status"
    });

  }
};

export const seeAnswers = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {

    const user = (req as any).user;

    // check user
    if (!user) {
      res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
      return;
    }

    const userId = user.id;
    const examId = Number(req.params.examId);

    // check examId
    if (!examId) {
      res.status(400).json({
        success: false,
        message: "Please provide examId in params"
      });
      return;
    }

    // find attempt
    const attempt = await prisma.attempt.findUnique({
      where: {
        userId_examId: {
          userId,
          examId
        }
      }
    });

    // attempt not found
    if (!attempt) {
      res.status(404).json({
        success: false,
        message: "You have not attempted this exam"
      });
      return;
    }

    // get questions with options and answers
    const questions = await prisma.question.findMany({
      where: {
        examId
      },
      include: {

        // all options
        options: {
          select: {
            id: true,
            text: true,
            isCorrect: true
          }
        },

        // user selected answer
        answers: {
          where: {
            attemptId: attempt.id
          },
          select: {
            optionId: true
          }
        }
      }
    });

    // format response
    const formattedQuestions = questions.map((question) => {

      // correct answer
      const correctAnswer = question.options.find(
        (option) => option.isCorrect
      );

      // user answer
      const userAnswer = question.answers[0];

      return {
        questionId: question.id,
        question: question.text,

        options: question.options.map((option) => ({
          id: option.id,
          text: option.text
        })),

        correctAnswer: correctAnswer
          ? {
              id: correctAnswer.id,
              text: correctAnswer.text
            }
          : null,

        userAnswer: userAnswer
          ? question.options.find(
              (option) => option.id === userAnswer.optionId
            )
          : null
      };
    });

    res.status(200).json({
      success: true,
      message: "Answers fetched successfully",
      data: formattedQuestions
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error in API"
    });

  }
};