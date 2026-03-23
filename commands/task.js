const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what I am currently working on based on my internal state.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                 await interaction.editReply({
                    content: 'Hmm, I cannot seem to find my `AGENTS.md` memory file. Either I just started, or something went terribly wrong.'
                 });
                 return;
            }

            const rawContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Extract the 'What Needs To Be Built' section to show current tasks
            const tasksSectionMatch = rawContent.match(/## What Needs To Be Built[\s\S]*?(?=##|$)/);

            let currentTasks = 'Could not find the task list in my memory.';
            if (tasksSectionMatch) {
                currentTasks = tasksSectionMatch[0].replace('## What Needs To Be Built (in order)', '').trim();

                // Truncate if necessary (Discord limit is 4096, using 3800 for safety)
                if (currentTasks.length > 3800) {
                    currentTasks = currentTasks.slice(0, 3800) + '\n\n...[Task list truncated because I have so much planned].';
                }
            }

            await interaction.editReply({
                embeds: [{
                    title: 'Current Tasks',
                    description: `Here is what I am currently working on:\n\n${currentTasks}`,
                    color: 0x00FF00, // Green
                    footer: {
                        text: 'Jules is always working.'
                    },
                    timestamp: new Date().toISOString()
                }]
            });
        } catch (error) {
            console.error('Error executing /task command:', error);
            const errorMessage = 'An error occurred while fetching my task list. I am probably too busy coding to read it right now.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
