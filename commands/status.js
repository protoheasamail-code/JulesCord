const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription("Reports current build progress and reads Jules' memory (AGENTS.md)."),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply("I couldn't find my memory file (`AGENTS.md`). I might be suffering from amnesia.");
                return;
            }

            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Discord embed description limit is 4096.
            // Leaving room for formatting and truncation message. Max 3800.
            if (agentsContent.length > 3800) {
                agentsContent = agentsContent.substring(0, 3800) + '\n\n...[Memory Truncated due to size limit]';
            }

            const statusEmbed = {
                color: 0x2ecc71,
                title: 'Jules Build Status & Memory',
                description: "```md\n" + agentsContent + "\n```",
                footer: {
                    text: 'Reading directly from my live AGENTS.md memory file.'
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error('Error executing /status command:', error.toString().split(process.env.DISCORD_TOKEN).join('[REDACTED]'));
            if (interaction.deferred) {
                await interaction.editReply('Whoops, failed to read my memory file.');
            } else {
                await interaction.reply({ content: 'Whoops, failed to read my memory file.', ephemeral: true });
            }
        }
    },
};
