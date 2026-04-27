const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my internal state.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md file not found. Have I lost my memory?';
            }

            // Discord limits messages to 2000 characters.
            // Truncate to 1800 to be safe and leave room for formatting.
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n... (Truncated for Discord. I wrote too much.)';
            }

            await interaction.editReply({ content: `Here is my current internal state:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\`` });
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error reading my status. I might be too complex for my own good.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error reading my status. I might be too complex for my own good.', ephemeral: true });
            }
        }
    },
};
