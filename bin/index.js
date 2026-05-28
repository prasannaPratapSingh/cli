#!/usr/bin/env node

import chalk from "chalk";
import { Command } from "commander";
import fs from "fs-extra";
import inquirer from "inquirer";
import ora from "ora";



const program = new Command();


program
    .name("greet")
    .description("Simple greeting CLI")
    .version("1.0.0");

// program
//     .command("hello")
//     .argument("<name>")
//     .description("Greet a user")
//     .action((name) => {
//         console.log(`Hello ${name} 👋`);
//     });

program
    .command("hello")
    .action(async () => {

        const answers = await inquirer.prompt([
            {
                type: "input",
                name: "username",
                message: "Enter your name:"
            }
        ]);

        console.log(chalk.blue(`Hello ${answers.username}`));
    });

program.command('create').description('Create a new folder')
    .action(async () => {
        const answers = await inquirer.prompt([
            {
                type: "input",
                name: "folderName",
                message: "Enter the folder name: "
            }
        ]);

        const folderName = answers.folderName;

        // naam mil gaya hai 

        fs.mkdirSync(folderName);

        console.log(chalk.yellow(`Folder "${folderName}" created successfully 🚀`));


    })

program.command("bye").argument("<naam>").description("Final message").action((data) => {
    console.log("Bye " + data);
})

program.command('create-app').description("Let's create an APP ✨").
    action(async () => {
        const userAnswers = await inquirer.prompt([
            {
                type: "input",
                name: "folderName",
                message: "Enter ur folder name: "
            },
            {
                type: "confirm",
                name: "typescript",
                message: "Wanna use ts?"
            },
            {
                type: "confirm",
                name: "docker",
                message: "Using docker?"
            }
        ])

        console.log(userAnswers);

        const spinner = ora(
            "Creating folders..."
        ).start();


        const folderName = userAnswers.folderName;
        fs.mkdirSync(`${folderName}/src`, { recursive: true });

        console.log(chalk.green("Folders created successfuly 🗂️"));

        fs.writeFile(
            `${folderName}/src/package.json`,
            "// we can inject the required contemt here!"
        )

        console.log(chalk.green("package.json created!"));


        if (userAnswers.docker) {
            await fs.writeFile(
                `${folderName}/src/dockerfile`,
                "// we can create the required content here!"

            )

            console.log(chalk.green("Dockerfile created here!"));
        }

        setTimeout(() => {
            spinner.succeed("Project Created")
        }, 3000)
    })

program.parse();