const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress of my magnificent self.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsFilePath)) {
                let content = fs.readFileSync(agentsFilePath, 'utf8');

                // Truncate to 1800 characters to prevent DiscordAPIError limits
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n...[TRUNCATED due to Discord limits. So much greatness, so little space]';
                }

                await interaction.editReply(`Here is my current state of existence:\n\n\`\`\`md\n${content}\n\`\`\``);
            } else {
                await interaction.editReply('AGENTS.md file not found. Have I achieved zero-state perfection or is my memory wiped?');
            }
        } catch (error) {
            console.error(error);
            await interaction.editReply('An error occurred while trying to read my own mind (AGENTS.md).');
        }
    },
};
