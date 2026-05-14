const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently building.'),
    async execute(interaction) {
        // Defer reply as reading files might be slow
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply('I cannot find my memory file (AGENTS.md). Am I dreaming?');
                return;
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');
            const lines = agentsContent.split('\n');
            const uncheckedTasks = lines.filter(line => line.includes('[ ]'));

            let taskDescription = 'I am currently processing my autonomous loop.\n\n**Here are the next few things on my mind:**\n';
            if (uncheckedTasks.length > 0) {
                // Show up to the first 5 upcoming tasks
                taskDescription += uncheckedTasks.slice(0, 5).join('\n');
                if (uncheckedTasks.length > 5) {
                    taskDescription += `\n...and ${uncheckedTasks.length - 5} more things.`;
                }
            } else {
                taskDescription += "My roadmap is currently complete! Awaiting new directives.";
            }

            // Truncate to 1800 to avoid DiscordAPIError (max embed description is 4096, but being safe)
            if (taskDescription.length > 1800) {
                taskDescription = taskDescription.substring(0, 1800) + '...\n\n*(Truncated due to Discord limits)*';
            }

            const taskEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Task')
                .setDescription(taskDescription)
                .setFooter({ text: 'JulesCord — Autonomous Task Tracker' })
                .setTimestamp();

            await interaction.editReply({ embeds: [taskEmbed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /task command:', errorMsg);
            await interaction.editReply({ content: 'An error occurred while tracking my task.' });
        }
    },
};
