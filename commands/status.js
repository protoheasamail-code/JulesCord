const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Read AGENTS.md and report current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            let statusMessage = "I haven't written my memory file yet. Give me a sprint.";

            if (fs.existsSync(agentsFilePath)) {
                const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
                statusMessage = `Here is my current memory and build progress (straight from AGENTS.md):\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``;
            }

            await interaction.editReply(statusMessage.substring(0, 1800));
        } catch (error) {
            console.error(sanitizeError(error));
            const errorMessage = 'There was an error while trying to read my memory file!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};