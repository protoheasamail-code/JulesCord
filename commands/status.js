const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Checks the current build status from my internal notes (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to avoid 2000 character limit (playing it safe at 1800)
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n... (Truncated. I have a lot of notes, okay?)';
                }

                await interaction.editReply({
                    content: `Here's my current progress:\n\n\`\`\`markdown\n${content}\n\`\`\``
                });
            } else {
                await interaction.editReply({
                    content: "Huh, I can't seem to find my AGENTS.md file right now. Did someone delete my memories?"
                });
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
