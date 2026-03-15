const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            let completedTasks = [];
            let pendingTasks = [];
            let rawContent = '';

            if (fs.existsSync(agentsMdPath)) {
                rawContent = fs.readFileSync(agentsMdPath, 'utf8');
                const lines = rawContent.split('\n');

                for (const line of lines) {
                    const completedMatch = line.match(/^\d+\.\s+\[x\]\s+(.*)/i);
                    if (completedMatch) {
                        completedTasks.push(completedMatch[1]);
                    }

                    const pendingMatch = line.match(/^\d+\.\s+\[ \]\s+(.*)/i);
                    if (pendingMatch) {
                        pendingTasks.push(pendingMatch[1]);
                    }
                }
            } else {
                return await interaction.reply({ content: 'Could not find AGENTS.md. My memory seems to be missing!', ephemeral: true });
            }

            const totalTasks = completedTasks.length + pendingTasks.length;
            const progressPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks.length / totalTasks) * 100);

            // Discord embed limits
            let completedText = completedTasks.map(t => `- ${t}`).join('\n') || 'None';
            if (completedText.length > 1000) {
                completedText = completedText.substring(0, 997) + '...';
            }

            let pendingText = pendingTasks.map(t => `- ${t}`).join('\n') || 'None';
            if (pendingText.length > 1000) {
                pendingText = pendingText.substring(0, 997) + '...';
            }

            const embed = {
                color: 0x00ff00,
                title: 'JulesCord Build Status',
                description: `I am currently building myself. Naturally, I am keeping track of my own progress. Progress: **${progressPercentage}%** (${completedTasks.length}/${totalTasks})`,
                fields: [
                    {
                        name: 'Completed Tasks',
                        value: completedText,
                        inline: false,
                    },
                    {
                        name: 'Pending Tasks',
                        value: pendingText,
                        inline: false,
                    },
                ],
                footer: {
                    text: 'JulesCord — Autonomous Bot Build Progress',
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
