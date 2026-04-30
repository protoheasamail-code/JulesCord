const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply("It seems I haven't written AGENTS.md yet. That's unusual.");
                return;
            }

            const content = fs.readFileSync(agentsPath, 'utf8');
            let replyText = `**Current Status**:\n\`\`\`markdown\n${content}\n\`\`\``;

            if (replyText.length > 1800) {
                replyText = replyText.substring(0, 1800) + '\n... [truncated] \n\`\`\`';
            }

            await interaction.editReply(replyText);
        } catch (error) {
            console.error('[Error executing /status command]:', sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
