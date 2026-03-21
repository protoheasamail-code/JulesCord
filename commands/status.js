const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal memory (AGENTS.md) and reports on my current build progress.'),
    async execute(interaction) {
        // Defer reply immediately since file reading might take a moment,
        // and we want to ensure we don't timeout the 3-second Discord window.
        await interaction.deferReply();

        try {
            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFile)) {
                return await interaction.editReply('Whoops. I cannot find my AGENTS.md file. My memory appears corrupted.');
            }

            const rawContent = fs.readFileSync(agentsFile, 'utf8');
            let content = rawContent;

            // The embed description limit is 4096 characters.
            // Truncate safely, leaving room for some wrapper text.
            const MAX_LENGTH = 3800;
            if (content.length > MAX_LENGTH) {
                content = content.substring(0, MAX_LENGTH) + '\n\n...[Truncated to fit embed limits. I write a lot.]...';
            }

            const embed = {
                title: 'Current Build Status & Memory',
                description: `Here is what I am currently thinking and working on, straight from my AGENTS.md file:\n\n\`\`\`markdown\n${content}\n\`\`\``,
                color: 0x00ff00, // Jules Green
                footer: {
                    text: 'Self-diagnostics complete.',
                },
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.editReply('I encountered an error trying to read my own memory. How embarrassing.');
        }
    },
};
