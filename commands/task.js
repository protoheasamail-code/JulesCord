const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsFilePath = path.join(__dirname, '../AGENTS.md');
            let currentTask = 'Thinking of what to do next... (No active task found)';

            if (fs.existsSync(agentsFilePath)) {
                const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
                const lines = agentsContent.split('\n');

                // Find the first unchecked item in the list
                for (const line of lines) {
                    if (line.match(/^\d+\.\s+\[ \]/)) {
                        // Extract just the task description
                        currentTask = line.substring(line.indexOf(']') + 2).trim();
                        break;
                    }
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Current Task')
                .setDescription(`Here is what I am autonomously working on right now:\n\n**${currentTask}**\n\nI mean, someone has to write the code.`)
                .setFooter({ text: 'Always building.' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /task command:', errorMsg);

            await interaction.editReply({ content: 'There was an error executing this command!' });
        }
    },
};
