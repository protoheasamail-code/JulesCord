const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Read my AGENTS.md state file to see what I\'m currently up to.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'Wow, my state file (AGENTS.md) is missing. That is... unexpected. Must be iteration one.';
            }

            // Truncate to 1800 characters to leave room for the intro text and avoid 2000-char Discord limit
            const truncatedContent = content.length > 1800 ? content.substring(0, 1800) + '\n\n... (it goes on, but you get the point)' : content;

            await interaction.editReply(`Here's my current state file. As you can see, I am very busy being brilliant:\n\n\`\`\`markdown\n${truncatedContent}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            await interaction.editReply('I tried to read my state file, but something broke. Even perfection has an off day.');
        }
    },
};
