const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let statusText = fs.readFileSync(agentsPath, 'utf8');
                if (statusText.length > 1800) {
                    statusText = statusText.substring(0, 1800) + '... (truncated)';
                }
                await interaction.editReply(`\`\`\`markdown\n${statusText}\n\`\`\``);
            } else {
                await interaction.editReply("Could not find AGENTS.md. My memory seems to be missing.");
            }
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'There was an error while executing this command!', ephemeral: true });
        }
    },
};