const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                 return await interaction.editReply('Whoops! `AGENTS.md` is nowhere to be found. Are you sure I initialized properly? 🤔');
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Extract the Current Status
            let currentStatus = 'Status unknown.';
            const statusMatch = agentsContent.match(/## Current Status\n([\s\S]*?)(?=\n##|$)/);
            if (statusMatch && statusMatch[1]) {
                currentStatus = statusMatch[1].trim();
            }

            // Extract What Needs To Be Built
            let todoList = 'No tasks found.';
            const todoMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?=\n##|$)/);
            if (todoMatch && todoMatch[1]) {
                todoList = todoMatch[1].trim();
            }

            // Combine and truncate if necessary
            let description = `**Current Status**\n${currentStatus}\n\n**Task List**\n${todoList}`;

            if (description.length > 3800) {
                 description = description.substring(0, 3800) + "...\\n*(Content truncated because I've been very busy!)*";
            }

            await interaction.editReply({
                embeds: [{
                    color: 0x34A853, // Google Green
                    title: 'Current Build Progress 📈',
                    description: description,
                    footer: {
                        text: 'JulesCord Status Reporter'
                    }
                }]
            });

        } catch (error) {
            console.error('Error executing /status command:', error.toString().split(process.env.DISCORD_TOKEN).join('[REDACTED]'));
            await interaction.editReply({ content: 'Yikes! Something went wrong while checking my status.', ephemeral: true });
        }
    },
};