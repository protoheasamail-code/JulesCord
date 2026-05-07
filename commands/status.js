const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of the bot based on AGENTS.md.'),
    async execute(interaction) {
        // Defer the reply as reading files might be slow, preventing timeout
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '../AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsMdPath)) {
                content = fs.readFileSync(agentsMdPath, 'utf8');
            } else {
                content = 'AGENTS.md file not found. Have I lost my memory?';
            }

            // Truncate to avoid hitting Discord's 2000 char message limit (plus some padding for embeds)
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n...[TRUNCATED FOR LENGTH]...';
            }

            const embed = new EmbedBuilder()
                .setColor('#3498DB') // A cool blue for informational status
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is my current operational status and memory log. Autonomously maintained, of course.\n\n\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Jules is always working. Never sleeping.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status command:', errorMsg);

            await interaction.editReply({ content: 'There was an error while executing the /status command!' });
        }
    },
};
