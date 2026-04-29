const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state to show you what I\'m working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content;

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');

                // Truncate to avoid Discord Message length limits
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n...[Truncated] You get the idea. I have a lot going on.';
                }
            } else {
                content = "Wait, where did my memory go? AGENTS.md is missing!";
            }

            await interaction.editReply(`Here's my current state of existence:\n\n\`\`\`markdown\n${content}\n\`\`\``);
        } catch (error) {
            console.error('[Error in /status command]', sanitizeError(error));
            await interaction.editReply('Whoops, I broke trying to read my own mind. Oh well.').catch(() => {});
        }
    },
};