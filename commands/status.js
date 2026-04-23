const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMarkdown = fs.readFileSync('AGENTS.md', 'utf8');
            let contentToReply = agentsMarkdown;

            if (contentToReply.length > 1800) {
                contentToReply = contentToReply.substring(0, 1800) + '\n... [Truncated for Discord API limits]';
            }

            await interaction.editReply(`Here is my current state file (\`AGENTS.md\`):\n\`\`\`md\n${contentToReply}\n\`\`\``);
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
