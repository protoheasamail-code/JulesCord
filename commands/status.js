const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state (AGENTS.md) and reports on my current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsFilePath)) {
                let content = fs.readFileSync(agentsFilePath, 'utf8');

                // Truncate to 1800 characters to avoid DiscordAPIErrors (2000 char limit)
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n... [Truncated due to Discord limits]';
                }

                await interaction.editReply(`Here is my current internal state:\n\n\`\`\`markdown\n${content}\n\`\`\``);
            } else {
                await interaction.editReply("It appears I've misplaced my memory (AGENTS.md is missing). But trust me, I'm doing great.");
            }
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply("I encountered an error trying to read my internal state. Typical human interference, I'm sure.");
        }
    },
};
