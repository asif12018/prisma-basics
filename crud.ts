import { prisma } from "./lib/prisma";

//create user

// async function run() {
//     const createUser = await prisma.user.create({
//         data: {
//             name:"muntahina",
//             email:"muntahina@gmail.com"
//         }
//     })

//     console.log("created user: ",createUser)
// }

// run();

//create post

// async function post() {
//     const createPost = await prisma.post.create({
//         data: {
//             title: "This is title",
//             content: "This is big content",
//             authorId: 1
//         }
//     })

//     console.log(createPost)
// }

// post();

//create profile data

// async function profile() {
//     const createProfile = await prisma.profile.create({
//         data: {
//             bio: "My bio",
//             userId: 1
//         }
//     })

//     console.log(createProfile)
// }

// profile();

// retreive all user

// async function getAllUser() {
//     const getAllUser = await prisma.user.findMany({
// include show included and all data
// include: {
//     posts: true,
//     profile: true,
// }

// select show just specific data
//         select: {
//             name: true,
//             posts: true,
//         }
//     });
//     console.log(getAllUser);
// }

// getAllUser();

//get specific data

// async function specificUser() {
//   const user = await prisma.user.findUnique({
//     where: {
//       id: 1,
//     },
//     include: {
//         posts: true
//     }
//   });

//   console.log(user);
// }

// specificUser();

//update a table

// async function updateUser(){
//     const updateUser = await prisma.profile.update({
//         where: {
//             userId: 1
//         },
//         data: {
//             bio:"Web developer"
//         },
//         select :{
//             id: true,
//             bio: true,
//             userId: true,
//             user: {
//                 select: {
//                     name: true,
//                     email: true,
//                 }
//             }
//         }
//     })

//     console.log(updateUser);
// }

// updateUser()

// delete user
// async function deleteUser() {
//   const deleteUser = await prisma.user.delete({
//     where: {
//       id: 2,
//     },
//   });

//   console.log(deleteUser);
// }

// deleteUser();


//upsert a user: update it, if not exist then create it


async function upsertUser() {
  const userData = await prisma.user.upsert({
    where: {
     email: "asif@gmail.com"
    },
    update: {
      name: "Asif Ahmed",
    },
    create: {
      name: "Asif Ahmed",
      email: "asif@gmail.com"
    },
  });

  console.log(userData);
}

upsertUser();
