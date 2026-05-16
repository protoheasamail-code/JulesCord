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
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let content = "No AGENTS.md found.";

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');

                // Truncate to avoid Discord length limits
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '...\n\n(Truncated due to length limits)';
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#2ecc71')
                .setTitle('Build Progress & Agent State')
                .setDescription(`Here is my current operational status based on AGENTS.md:\n\n\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Status retrieved autonomously' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`[Error in /status] ${errorMsg}`);

            await interaction.editReply({ content: 'I encountered an error trying to read my own status. I must be having an existential crisis.' }).catch(console.error);
        }
    },
};
