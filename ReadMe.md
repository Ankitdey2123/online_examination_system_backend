# first step
npm i

npm uninstall prisma @prisma/client

npm install prisma@6.5.0 --save-dev
npm install @prisma/client@6.5.0

# prisma connection url
DATABASE_URL="postgresql://postgres:password@localhost:5432/Online_Examination"

replace the password with your own postgresql password

# for migrate the database
npx prisma migrate dev --name {any name }

# generate prisma client
npx prisma generate

# for reset migration database
npx prisma migrate reset

# for seeding the database
npx prisma db seed

need package.json
"prisma":{
    "seed":"ts-node prisma/seed.ts"
}

need seed.ts file inside the prisma folder


## need a .env file 

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

## core table
1. User
2. Role
3. Permission
4. Exam
5. Question
6. Option
7. ExamCenter (remove)
8. Attempt   (remove)
9. Answer    (remove)

## Relational Tables
1. UserRole
2. RolePermission
3. AttemptQuestion
4. ExamCenterMapping

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

## API collections
> file name
postman

>collection file name
Online Examination System.postman_collection.json

>environment variable file name
Online Examination System.postman_environment.json

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

## technology use

>backend code: node js + typescript
>database : prostgresql
>ORM : prisma

>package used:
1. express
2. bcrypt
3. nodemon
4. jsonwebtoken
5. cors
6. dotenv
7. prisma 
8. prisma clinet
9. zod
10. typescript

///////////////////////////////////////////////////////////////////////////////////
## docker setup and run
docker compose up -d

## stop docker container
docker compose stop

## aws setup
download aws-CLI (run through CMD only)

>>run commands
1. aws --version

>output of the command<aws-cli/2.x.x Python/3.x>

2. aws configure

Access Key ID: test
AWS Secret Access Key: test
Default region name: us-east-1
Default output format: json

3. aws --endpoint-url=http://localhost:4566 s3 mb s3://my-course-bucket

4. aws --endpoint-url=http://localhost:4566 s3 ls

>output of the command <my-course-bucket>


