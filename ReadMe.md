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
7. ExamCenter
8. Attempt   
9. Answer 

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




