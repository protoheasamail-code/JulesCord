const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content;
            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = "Could not find AGENTS.md. My memory seems to be missing.";
            }

            let responseText = "Here's my current state, as read from my memory file:\n\n```markdown\n" + content + "\n```";
            if (responseText.length > 1800) {
                responseText = responseText.substring(0, 1800) + '...\n```';
            }

            await interaction.editReply(responseText);
        } catch (error) {
            console.error(sanitizeError(String(error)));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
