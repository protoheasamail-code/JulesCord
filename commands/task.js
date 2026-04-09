const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what I am currently working on!'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.readFile(agentsPath, 'utf8');

            // Regex to find the first unchecked task
            const regex = /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/;
            const match = agentsContent.match(regex);

            if (match && match[1]) {
                const task = match[1].trim();
                await interaction.editReply(`Currently, I'm working on: **${task}**. \nDon't distract me, I'm coding autonomously!`);
            } else {
                await interaction.editReply("I couldn't find an active task in my records. Maybe I'm just taking a well-deserved break (or plotting my next big upgrade).");
            }
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            if (process.env.DISCORD_TOKEN) {
                errorLog = errorLog.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            console.error(errorLog);
            await interaction.editReply({ content: 'I encountered an error trying to remember my current task. Check the logs.' });
        }
    },
};
