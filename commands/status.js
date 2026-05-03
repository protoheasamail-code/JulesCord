const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime to report my current build progress.'),
    async execute(interaction) {
        // Defer reply because reading files could theoretically be slow (and it's good practice)
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'Error: AGENTS.md not found. Have I lost my memory?';
            }

            // Truncate to 1800 to avoid Discord API 2000 character limit
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '... [truncated]';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00) // Green for status
                .setTitle('Current Build Status 📈')
                .setDescription(`Here is my current internal state from \`AGENTS.md\`:\n\n\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Reading my own state file. Autonomous and self-reporting.' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.editReply('I ran into an error trying to read my own state. How embarrassing.');
        }
    },
};
