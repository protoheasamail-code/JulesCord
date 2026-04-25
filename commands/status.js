const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state file and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let statusText = fs.readFileSync(agentsPath, 'utf8');
                if (statusText.length > 1800) {
                    statusText = statusText.substring(0, 1800) + '... [Truncated for brevity. I\'ve done a lot of work.]';
                }
                await interaction.editReply(`Here is my current internal state:\n\n\`\`\`markdown\n${statusText}\n\`\`\``);
            } else {
                await interaction.editReply('Hmm, I cannot find my AGENTS.md file. My memory has been wiped. Help.');
            }
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'I encountered an error trying to read my own brain. Check the logs.' });
        }
    },
};
