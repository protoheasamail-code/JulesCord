const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what Jules is currently working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = 'AGENTS.md not found or could not be read.';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            }

            // Extract the "What Needs To Be Built" section
            let taskText = "I am too smart to tell you, or I'm currently figuring it out.";
            const match = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?:\n##|$)/);

            if (match && match[1]) {
                const lines = match[1].trim().split('\n');
                const nextTask = lines.find(line => line.includes('[ ]'));
                if (nextTask) {
                    taskText = `My current task is: **${nextTask.replace(/^(\d+\.\s*\[\s*\]\s*)/, '')}**`;
                } else {
                     taskText = "I have completed all tasks in my roadmap. I am awaiting my next grand directive.";
                }
            }

            if (taskText.length > 1800) {
                taskText = taskText.substring(0, 1800) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Task')
                .setDescription(taskText)
                .setFooter({ text: 'Built by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error executing this command!', ephemeral: true });
            }
        }
    },
};