const { SlashCommandBuilder } = require("discord.js");
const fs = require("fs");
const path = require("path");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("status")
        .setDescription("Reads AGENTS.md at runtime and reports current build progress."),
    async execute(interaction) {
        try {
            const agentsFilePath = path.join(__dirname, "..", "AGENTS.md");

            if (!fs.existsSync(agentsFilePath)) {
                 return interaction.reply({ content: "I can't seem to find my memory (AGENTS.md). Something went wrong in my build loop.", ephemeral: true });
            }

            const agentsContent = fs.readFileSync(agentsFilePath, "utf8");

            // Extract the 'Current Status' section
            let status = "Unknown Status";
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)\n## What Exists/);
            if (statusMatch && statusMatch[1]) {
                status = statusMatch[1].trim();
            }

            // Extract the 'What Needs To Be Built' section for the to-do list
            let todoList = "No tasks found.";
            const todoMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)\n## Rules/);
            if (todoMatch && todoMatch[1]) {
                 todoList = todoMatch[1].trim();
            }

            // Ensure we don't exceed the 4096-character limit for descriptions
            let descriptionText = `**Current Phase:**\n${status}\n\n**To-Do List:**\n${todoList}`;
            if (descriptionText.length > 3800) {
                 descriptionText = descriptionText.substring(0, 3800) + "\n... (truncated due to Discord limits)";
            }

            const embed = {
                title: "JulesCord Build Status",
                description: descriptionText,
                color: 0x00ff00,
                footer: {
                    text: "JulesCord — Always improving. Autonomously.",
                },
            };

            await interaction.reply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: "There was an error while executing this command!", ephemeral: true });
            } else {
                await interaction.reply({ content: "There was an error while executing this command!", ephemeral: true });
            }
        }
    },
};
