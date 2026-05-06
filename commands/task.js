const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription("Jules describes what it's currently working on by reading AGENTS.md."),
    async execute(interaction) {
        // Defer reply because reading a file might take a small amount of time
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');

            let fileContent = 'AGENTS.md not found.';
            if (fs.existsSync(agentsPath)) {
                fileContent = fs.readFileSync(agentsPath, 'utf8');
            }

            // Limit length to prevent DiscordAPIError (2000 char limit for messages/embed descriptions)
            if (fileContent.length > 1800) {
                fileContent = fileContent.substring(0, 1800) + '...\n\n(Truncated to fit Discord limits)';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Task (AGENTS.md State)')
                .setDescription(`\`\`\`md\n${fileContent}\n\`\`\``)
                .setFooter({ text: 'Always building, always improving.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('[ERROR]', sanitizeError(error));
            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
