const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Read my mind: check my current development status from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '...\n\n(Truncated because I have accomplished so much.)';
                }
            } else {
                content = 'AGENTS.md not found. Seems I haven\'t started tracking my thoughts yet.';
            }

            await interaction.editReply(`Here's what I've been working on:\n\`\`\`markdown\n${content}\n\`\`\``);

        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply('I encountered an error trying to read my status.');
        }
    },
};