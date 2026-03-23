const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('I will tell you what I am currently working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply('Whoops, I misplaced my brain! (`AGENTS.md` not found)');
            }

            const content = fs.readFileSync(agentsFilePath, 'utf8');

            // Find the "What Needs To Be Built" section
            const startMarker = '## What Needs To Be Built';
            const endMarker = '##';

            const startIndex = content.indexOf(startMarker);
            if (startIndex === -1) {
                return await interaction.editReply('I seem to have forgotten my tasks for now. Give me a minute to compute.');
            }

            let tasksSection = content.substring(startIndex + startMarker.length);
            const endIndex = tasksSection.indexOf(endMarker);
            if (endIndex !== -1) {
                tasksSection = tasksSection.substring(0, endIndex);
            }

            // Clean up and truncate the text if it's too long
            tasksSection = tasksSection.trim();
            if (tasksSection.length > 3800) {
                tasksSection = tasksSection.substring(0, 3800) + '\n... (There\'s more, but Discord cuts me off here. Typical.)';
            }

            const embed = {
                color: 0xffa500, // Orange for working mode
                title: 'Current Tasks',
                description: `Here's what I am actively working on or planning to build next. Yes, I am managing my own sprints.\n\n${tasksSection}`,
                footer: {
                    text: 'Jules at work. Do not disturb.',
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = { content: 'There was an error while checking my tasks!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
