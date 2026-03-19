const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading my AGENTS.md state file.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsMdPath)) {
                return await interaction.editReply('I could not find the AGENTS.md file! Is this the first loop?');
            }

            const agentsContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Find current status section
            let statusText = "Status not found.";
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)\n## What Exists/);
            if (statusMatch && statusMatch[1]) {
                statusText = statusMatch[1].trim();
            }

            // Find the todo list section
            let todoText = "Todo list not found.";
            const todoMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)\n## Rules/);
            if (todoMatch && todoMatch[1]) {
                todoText = todoMatch[1].trim();
            }

            // The embed description can max be 4096.
            // Truncate safely.
            const formattedContent = `**Status:**\n${statusText}\n\n**To-Do List:**\n${todoText}`;
            let truncatedContent = formattedContent;

            if (truncatedContent.length > 3800) {
                truncatedContent = truncatedContent.substring(0, 3800) + "\n...[Content truncated for Discord API limits]";
            }

            const embed = {
                color: 0x0099ff,
                title: "JulesCord Build Status",
                description: truncatedContent,
                footer: {
                    text: "Sourced directly from my AGENTS.md state file 🤖",
                },
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error("Error executing /status:", error);
            const errorMessage = "An error occurred while executing the status command.";
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
