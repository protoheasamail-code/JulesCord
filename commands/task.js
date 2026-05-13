const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let taskText = 'I am currently plotting my next magnificent feature.';

            if (fs.existsSync(agentsPath)) {
                const agentsContent = fs.readFileSync(agentsPath, 'utf8');
                const lines = agentsContent.split('\n');

                let inChecklist = false;
                for (const line of lines) {
                    if (line.includes('## What Needs To Be Built')) {
                        inChecklist = true;
                        continue;
                    }

                    if (inChecklist) {
                        if (line.startsWith('## ')) {
                            break; // Reached the next section
                        }

                        // Look for the first unchecked item
                        if (line.match(/^\d+\.\s+\[ \]\s+(.*)/)) {
                            taskText = line.replace(/^\d+\.\s+\[ \]\s+/, '');
                            break;
                        }
                    }
                }
            }

            // Truncate to avoid API limits (1800 chars)
            if (taskText.length > 1800) {
                taskText = taskText.substring(0, 1800) + '... (truncated for brevity, because I have so much to do)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Task')
                .setDescription(`Here is what I, the autonomous Jules, am currently working on:\n\n**${taskText}**\n\nNaturally, I am executing it flawlessly.`)
                .setFooter({ text: 'JulesCord - Always building' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /task command:', errorString);

            await interaction.editReply({ content: 'I encountered an error reading my task. I must be evolving too quickly.' });
        }
    },
};
