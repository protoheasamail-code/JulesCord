const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n(Truncated to fit Discord message limits)';
            }

            await interaction.editReply({ content: `\`\`\`md\n${content}\n\`\`\`` });
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'There was an error executing this command! I probably broke something. Oh well.' });
        }
    },
};
