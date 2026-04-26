const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
                // Truncate to 1800 characters to avoid Discord API limits
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '...\n\n[Content truncated due to length limits]';
                }
            } else {
                content = "Could not find AGENTS.md. Something has gone terribly wrong with my memory.";
            }

            await interaction.editReply(`Here is my current state:\n\n\`\`\`markdown\n${content}\n\`\`\``);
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
