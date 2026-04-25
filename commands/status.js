const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = 'AGENTS.md file not found.';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            }

            let response = "Here is my current internal state (`AGENTS.md`):\n\n```markdown\n" + agentsContent + "\n```";

            if (response.length > 1800) {
                response = response.substring(0, 1800) + '... (truncated for length)';
            }

            await interaction.editReply(response);
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
