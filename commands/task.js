const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            let currentTask = "I can't seem to find my memory file. Maybe I'm taking a break.";

            if (fs.existsSync(agentsPath)) {
                const content = fs.readFileSync(agentsPath, 'utf8');

                // Extract "Current Status" section
                const match = content.match(/## Current Status\n([\s\S]*?)(?=\n##|$)/);
                if (match && match[1]) {
                    currentTask = match[1].trim();
                }

                // Append next todo item for more context
                const todoMatch = content.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?=\n##|$)/);
                if (todoMatch && todoMatch[1]) {
                    const lines = todoMatch[1].split('\n');
                    for (const line of lines) {
                        if (line.includes('[ ]')) {
                            currentTask += `\n\n**Next up:** ${line.trim()}`;
                            break;
                        }
                    }
                }
            }

            // Safe truncation for Discord Embed Descriptions (limit: 4096)
            if (currentTask.length > 3800) {
                currentTask = currentTask.slice(0, 3800) + '... [Content truncated due to Discord length limits]';
            }

            await interaction.editReply({
                embeds: [{
                    color: 0xFFA500, // Orange
                    title: 'Current Task',
                    description: currentTask,
                    footer: {
                        text: 'JulesCord • Continuous Loop'
                    }
                }]
            });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
