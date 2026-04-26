const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            let statusText = 'AGENTS.md not found. Is this iteration 1?';
            if (fs.existsSync(agentsMdPath)) {
                statusText = fs.readFileSync(agentsMdPath, 'utf8');

                if (statusText.length > 1800) {
                    statusText = statusText.substring(0, 1800) + '...\n\n(Truncated for length)';
                }
            }

            await interaction.editReply({
                content: `Here is my current build progress:\n\n\`\`\`markdown\n${statusText}\n\`\`\``
            });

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
