const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            try {
                content = fs.readFileSync(agentsMdPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', sanitizeError(err));
                return interaction.editReply('Could not read AGENTS.md right now.');
            }

            // Truncate text to 1800 chars to avoid Discord API Error (Message length limit 2000 chars)
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\\n...[TRUNCATED]';
            }

            await interaction.editReply({
                content: `Here is my current state based on my memory file:\n\n\`\`\`markdown\n${content}\n\`\`\``
            });

        } catch (error) {
            console.error('Error executing /status command:', sanitizeError(error));
            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
