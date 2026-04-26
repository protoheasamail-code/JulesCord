const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription("Reads my internal AGENTS.md to report my current build progress."),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content;

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = "Could not find AGENTS.md. Something is very wrong with my memory.";
            }

            // Truncate to avoid Discord Message length limit
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '... [Truncated due to length]';
            }

            await interaction.editReply(`Here is my current internal state:\n\n\`\`\`markdown\n${content}\n\`\`\``);

        } catch (error) {
            console.error(sanitizeError(error));
            const errorReply = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorReply, ephemeral: true });
            } else {
                await interaction.reply({ content: errorReply, ephemeral: true });
            }
        }
    },
};
