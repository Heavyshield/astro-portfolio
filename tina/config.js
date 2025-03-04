import { defineConfig } from "tinacms";

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,

  // Get this from tina.io
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  // Get this from tina.io
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "assets",
      publicFolder: "public",
    },
  },
  // See docs on content modeling for more info on how to setup new content models: https://tina.io/docs/schema/
  schema: {
    collections: [
      {
        name: "navbar",
        label: "Navbar",
        path: "src/content/navbar",
        ui: {
          // Don't allow editors to create new items
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "name",
            label: "Name",
            required: true,
            isTitle: true,
          },
          {
            type: "string",
            name: "link",
            label: "Link",
          }
        ]
      },
      {
        name: "logo",
        label: "Logo",
        path: "/src/content/logo",
        ui: {
          // Don't allow editors to create new items
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "companyName",
            label: "Company Name",
            required: true,
            isTitle: true,
          }
        ]
      },
      {
        name: "personInformation",
        label: "Person Information",
        path: "src/content/personalInfo",
        ui: {
          // Don't allow editors to create new items
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "name",
            label: "Name",
            required: true,
            isTitle: true,
          },
          {
            type: "string",
            name: "role",
            label: "Role",
          },
          {
            type: "string",
            name: "city",
            label: "City",
          },
          {
            type: "string",
            name: "dob",
            label: "Date of Birth",
          },
          {
            type: "string",
            name: "address",
            label: "Address",
          },
          {
            type: "string",
            name: "zip",
            label: "Zip",
          },
          {
            type: "string",
            name: "email",
            label: "Email",
          },
          {
            type: "string",
            name: "phone",
            label: "Phone",
          },
          {
            type: "number",
            name: "completeProject",
            label: "Complete Project",
          },
          {
            type: "image",
            name: "selfImg1",
            label: "Self Image 1",
          },
          {
            type: "image",
            name: "selfImg2",
            label: "Self Image 2",
          },
          {
            type: "string",
            name: "behindTitle",
            label: "Behind Title",
          },
          {
            type: "string",
            name: "frontTitle",
            label: "Front Title",
          },
          {
            type: "string",
            name: "Line",
            label: "Line",
          },
          {
            type: "string",
            name: "hireLink",
            label: "Hire Link",
          },
          {
            type: "string",
            name: "workLink",
            label: "Work Link",
          },
          {
            type: "string",
            name: "resume",
            label: "Resume",
          }
        ]
      },
      {
        name: "resume",
        label: "Resume",
        path: "src/content/resume",
        ui: {
          // Don't allow editors to create new items
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "behindTitle",
            label: "Behind Title",
          },
          {
            type: "string",
            name: "frontTitle",
            label: "Front Title",
          },
          {
            type: "string",
            name: "line",
            label: "Line",
          },
        ]
      },
      {
        name: "resumeEducationCards",
        label: "Resume Education Cards",
        path: "src/content/resumeEducation",
        ui: {
          // Don't allow editors to create new items
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "year",
            label: "Year",
          },
          {
            type: "string",
            name: "degree",
            label: "Degree",
          },
          {
            type: "string",
            name: "university",
            label: "University",
          },
          {
            type: "string",
            name: "bio",
            label: "Bio",
          },
        ]
      },
      {
        name: "resumeExperience",
        label: "Resume Experience Cards",
        path: "src/content/resumeExperience",
        ui: {
          // Don't allow editors to create new items
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "year",
            label: "Year",
          },
          {
            type: "string",
            name: "role",
            label: "Eole",
          },
          {
            type: "string",
            name: "company",
            label: "Company",
          },
          {
            type: "string",
            name: "bio",
            label: "Bio",
          },
        ]
      },
      {
        name: "services",
        label: "Services",
        path: "src/content/services",
        ui: {
          // Don't allow editors to create new items
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "behindTitle",
            label: "Behind Title",
          },
          {
            type: "string",
            name: "frontTitle",
            label: "Front Title",
          },
          {
            type: "string",
            name: "line",
            label: "Line",
          },
        ]
      },
      {
        name: "servicesCards",
        label: "Services Cards",
        path: "src/content/servicesCard",
        fields: [
          {
            type: "string",
            name: "serviceName",
            label: "Service Name",
            required: true,
            isTitle: true,
          },
          {
            type: "image",
            name: "imageUrl",
            label: "Image Url",
          },
          {
            type: "string",
            name: "serviceLink",
            label: "Service Link",
          },
        ]
      },
      {
        name: "skills",
        label: "Skills",
        path: "src/content/skills",
        ui: {
          // Don't allow editors to create new items
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "behindTitle",
            label: "Behind Title",
          },
          {
            type: "string",
            name: "frontTitle",
            label: "Front Title",
          },
          {
            type: "string",
            name: "line",
            label: "Line",
          },
        ]
      },
      {
        name: "skillsCard",
        label: "Skills Card",
        path: "src/content/skillsCard",
        fields: [
          {
            type: "string",
            name: "skillName",
            label: "Skill Name",
            required: true,
            isTitle: true,
          },
          {
            type: "number",
            name: "percentage",
            label: "Percentage",
          }
        ]
      },
      {
        name: "projects",
        label: "Projects",
        path: "src/content/projects",
        ui: {
          // Don't allow editors to create new items
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "behindTitle",
            label: "Behind Title",
          },
          {
            type: "string",
            name: "frontTitle",
            label: "Front Title",
          },
          {
            type: "string",
            name: "line",
            label: "Line",
          },
        ]
      },
      {
        name: "projectsCards",
        label: "Projects Cards",
        path: "src/content/projectsCard",
        ui: {
          // Don't allow editors to create new items
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "title",
            label: "title",
          },
          {
            type: "string",
            name: "text",
            label: "Text",
          },
          {
            type: "string",
            name: "projectLink",
            label: "Project Link",
          },
          {
            type: "image",
            name: "backgroundImage",
            label: "Background Image",
          },
        ]
      },
      {
        name: "blogs",
        label: "Blogs",
        path: "src/content/blogs",
        ui: {
          // Don't allow editors to create new items
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "behindTitle",
            label: "Behind Title",
          },
          {
            type: "string",
            name: "frontTitle",
            label: "Front Title",
          },
          {
            type: "string",
            name: "line",
            label: "Line",
          },
        ]
      },
      {
        name: "blogsCards",
        label: "Blogs Cards",
        path: "src/content/blogsCard",
        ui: {
          // Don't allow editors to create new items
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "blogLink",
            label: "Blog Link",
          },
          {
            type: "image",
            name: "backgroundImage",
            label: "Background Image",
          },
          {
            type: "string",
            name: "date",
            label: "Date",
          },
          {
            type: "string",
            name: "person",
            label: "Person",
          },
          {
            type: "number",
            name: "chatCount",
            label: "Chat Count",
          },
          {
            type: "string",
            name: "title",
            label: "Title",
          },
          {
            type: "string",
            name: "text",
            label: "Text",
          }
        ]
      },
      {
        name: "counter",
        label: "Counter",
        path: "src/content/counter",
        ui: {
          // Don't allow editors to create new items
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "number",
            name: "number",
            label: "Number",
          },
          {
            type: "string",
            name: "title",
            label: "Title",
          },
        ]
      },
      {
        name: "text",
        label: "Text",
        path: "src/content/text",
        fields: [
          {
            type: "string",
            name: "iam",
            label: "I am"
          },
          {
            type: "string",
            name: "available",
            label: "Available"
          },
          {
            type: "string",
            name: "freelance",
            label: "Freelance"
          },
          {
            type: "string",
            name: "line",
            label: "Line"
          },
          {
            type: "string",
            name: "hireLink",
            label: "hireLink"
          },
          {
            type: "image",
            name: "backgroundImage",
            label: "Background Image"
          },
        ]
      },
      {
        name: "contact",
        label: "Contact",
        path: "src/content/contact",
        ui: {
          // Don't allow editors to create new items
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "behindTitle",
            label: "Behind Title",
          },
          {
            type: "string",
            name: "frontTitle",
            label: "Front Title",
          },
          {
            type: "string",
            name: "line",
            label: "Line",
          },
          {
            type:"string",
            name:"accessKey",
            label:"Access Key"
          },
          {
            type:"image",
            name:"image",
            label:"Image"
          }
        ]
      },
      {
        name: "contactCards",
        label: "Contact Cards",
        path: "src/content/contactCard",
        ui: {
          // Don't allow editors to create new items
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "title",
            label: "Title",
            required: true,
            isTitle: true
          },
          {
            type: "string",
            name: "data",
            label: "Data",
          },
          {
            type: "string",
            name: "icon",
            label: "Icon",
          }
        ]
      },
      {
        name: "footer",
        label: "Footer",
        path: "src/content/footer",
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "aboutTitle",
            label: "About Title",
          },
          {
            type: "string",
            name: "aboutLine",
            label: "About Line",
          },
          {
            type: "string",
            name: "linkTitle",
            label: "Link Title",
          },
          {
            type: "string",
            name: "servicesTitle",
            label: "Services Title",
          },
          {
            type: "string",
            name: "haveAQuestionsTitle",
            label: "Have A Questions Title",
          },
          {
            type: "string",
            name: "address",
            label: "Address",
          },
          {
            type: "string",
            name: "phone",
            label: "Phone",
          },
          {
            type: "string",
            name: "email",
            label: "email",
          },
          {
            type: "number",
            name: "copyRightYear",
            label: "Copy Right Year",
          },
          {
            type: "string",
            name: "madeBy",
            label: "Made By",
          },
          {
            type: "string",
            name: "madeByLink",
            label: "Made By Link",
          },
          {
            type: "object",
            name: "aboutSocialLinks",
            label: "About Social Links",
            list: true,
            ui: {
              max: 3,
              min: 3,
            },
            fields: [
              {
                type: "string",
                name: "link",
                label: "Link"
              },
              {
                type: "string",
                name: "icon",
                label: "Icon"
              }
            ]
          },
          {
            type: "object",
            name: "pageLinks",
            label: "Page Links",
            list: true,
            ui: {
              max: 5,
              min: 5,
            },
            fields: [
              {
                type: "string",
                name: "name",
                label: "Name"
              },
              {
                type: "string",
                name: "link",
                label: "link"
              }
            ]
          },
          {
            type: "object",
            name: "servicesLinks",
            label: "Services Links",
            list: true,
            ui: {
              max: 5,
              min: 5,
            },
            fields: [
              {
                type: "string",
                name: "name",
                label: "Name"
              },
              {
                type: "string",
                name: "link",
                label: "link"
              }
            ]
          }
        ]
      }
    ],
  },
});
