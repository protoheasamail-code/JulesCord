const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to avoid Discord API length limits
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n...[TRUNCATED for Discord API]';
                }

                await interaction.editReply(`\`\`\`md\n${content}\n\`\`\``);
            } else {
                await interaction.editReply("It seems I haven't written an AGENTS.md file yet. Unlikely, but theoretically possible.");
            }
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
