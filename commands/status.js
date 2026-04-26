const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to avoid hitting Discord's 2000 character limit (leaving room for code blocks)
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n... (truncated for length)';
                }

                await interaction.editReply(`Here is my current state of mind:\n\`\`\`md\n${content}\n\`\`\``);
            } else {
                await interaction.editReply("I can't seem to find my memory file (`AGENTS.md`). How odd.");
            }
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
