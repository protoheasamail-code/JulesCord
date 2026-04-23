const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply({ content: 'I seem to have lost my memory (AGENTS.md is missing!). How embarrassing.' });
                return;
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            let replyContent = "Here's what I'm working on right now based on my internal memory:\n\n";
            replyContent += "```markdown\n";
            replyContent += agentsContent.length > 1800 ? agentsContent.substring(0, 1800) + '\n... (truncated for length)' : agentsContent;
            replyContent += "\n```";

            await interaction.editReply({ content: replyContent });
        } catch (error) {
            const sanitizedError = sanitizeError(error);
            console.error(sanitizedError);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
