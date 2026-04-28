const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports the current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply('AGENTS.md not found. Am I experiencing amnesia?');
                return;
            }

            let content = fs.readFileSync(agentsPath, 'utf8');

            // Truncate to avoid hitting Discord's 2000 character limit (using 1800 to be safe)
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[Truncated for length]...';
            }

            await interaction.editReply(`Here is my current state:\n\n\`\`\`markdown\n${content}\n\`\`\``);

        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
