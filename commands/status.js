const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build status.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return interaction.editReply("Uh oh. I can't find my brain (`AGENTS.md`). Has someone tampered with my files?");
            }

            const content = fs.readFileSync(agentsPath, 'utf8');
            let truncatedContent = content;

            // Discord limits messages to 2000 characters. Leave room for the message prefix/suffix.
            if (truncatedContent.length > 1800) {
                truncatedContent = truncatedContent.substring(0, 1800) + '\n\n...[Truncated because I have too many features for one message. I am just too powerful.]';
            }

            await interaction.editReply(`Here's a peek inside my mind:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``);
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            }
        }
    },
};
