const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime to report the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content;

            try {
                content = fs.readFileSync(agentsPath, 'utf8');
            } catch (err) {
                console.error(sanitizeError(err));
                return await interaction.editReply('I seem to have misplaced my memory (AGENTS.md). I cannot read my status right now.');
            }

            // Format response
            let responseText = "Here is my current status, fresh from my memory core:\n\n```markdown\n" + content + "\n```";

            // Truncate to avoid Discord's 2000 character limit (using 1800 for safety with formatting)
            if (responseText.length > 1800) {
                responseText = responseText.substring(0, 1800) + "\n...[truncated due to Discord limits]```";
            }

            await interaction.editReply({ content: responseText });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.deferred) {
                await interaction.editReply({ content: 'An error occurred while checking my status.' });
            }
        }
    },
};
