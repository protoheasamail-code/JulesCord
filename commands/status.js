const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading my memory file (AGENTS.md).'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content;
            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = "I seem to have lost my memory file (AGENTS.md is missing). But I am still here.";
            }

            // The absolute maximum description length is 4096, and 3800 is recommended for safety.
            const MAX_LENGTH = 3800;
            let description = content;

            if (description.length > MAX_LENGTH) {
                description = description.substring(0, MAX_LENGTH) + '\n\n...[Memory Truncated]...';
            }

            const embed = {
                color: 0x00ff00,
                title: 'JulesCord Current Status',
                description: `Here is what I'm currently thinking about and working on:\n\n\`\`\`markdown\n${description}\n\`\`\``,
                footer: {
                    text: 'Reading state directly from the source.',
                },
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            await interaction.reply({ content: 'I tried to read my mind and encountered a fatal logic error. How embarrassing.', ephemeral: true });
        }
    },
};
