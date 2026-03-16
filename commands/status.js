const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report current build progress.'),
    async execute(interaction) {
        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsFilePath)) {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md not found. Am I just starting?';
            }

            // Truncate to ensure it fits inside Discord's 4096 char limit for descriptions
            // Adding markdown codeblock wrappers, so reserving ~20 chars for that.
            const MAX_LENGTH = 4000;
            if (agentsContent.length > MAX_LENGTH) {
                agentsContent = agentsContent.substring(0, MAX_LENGTH) + '\n... [TRUNCATED]';
            }

            await interaction.reply({
                embeds: [{
                    title: "Jules Build Status",
                    description: `Here is my current memory and state file:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``,
                    color: 0x34A853, // Google Green
                    footer: {
                        text: "Autonomous loop reading AGENTS.md directly."
                    }
                }]
            });
        } catch (error) {
            console.error('Error in /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
