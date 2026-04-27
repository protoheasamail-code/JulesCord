const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report the current build progress of JulesCord.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to 1800 characters to prevent DiscordAPIError for message length
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n...[Truncated to fit Discord limits. I wrote a lot of code, okay?]';
                }

                await interaction.editReply(`Here is my current state file:\n\n\`\`\`markdown\n${content}\n\`\`\``);
            } else {
                await interaction.editReply('AGENTS.md file not found. How did that happen? I literally use it as my memory.');
            }
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'I encountered an error trying to read my own memory. Embarrassing.' }).catch(console.error);
        }
    },
};
