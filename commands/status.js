const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n... (truncated)';
            }

            await interaction.editReply(`Here is my current status, straight from my AGENTS.md memory:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``);
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'There was an error reading my status.' }).catch(e => console.error(sanitizeError(e)));
        }
    },
};
