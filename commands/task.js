const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Discord has a strict 2000 character limit for messages. Let's truncate just to be safe.
            if (agentsContent.length > 1900) {
                agentsContent = agentsContent.substring(0, 1900) + '\n\n... (truncated because I wrote too much!)';
            }

            await interaction.editReply(`Here's a peek at my brain (AGENTS.md):\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``);
        } catch (error) {
            console.error('Error in /task command:', error);
            const errorMessage = "Oops, I had trouble reading my own mind (failed to load AGENTS.md).";

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply(errorMessage);
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
