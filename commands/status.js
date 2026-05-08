const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsFilePath = path.join(__dirname, '../AGENTS.md');
            let content = '';

            try {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            } catch (err) {
                content = "Could not read AGENTS.md. Perhaps I haven't created it yet?";
            }

            // Truncate to 1800 characters to respect Discord's 2000 character limit for descriptions
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[TRUNCATED]';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Jules Build Status')
                .setDescription(`\`\`\`md\n${content}\n\`\`\``)
                .setFooter({ text: 'Status retrieved autonomously by Jules' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorStr = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorStr = errorStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorStr = errorStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`[Error in /status command] ${errorStr}`);

            await interaction.editReply({ content: 'An error occurred while executing this command.' }).catch(() => {});
        }
    },
};
