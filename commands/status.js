const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = 'AGENTS.md not found.';

            if (fs.existsSync(agentsFilePath)) {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
                if (agentsContent.length > 1800) {
                    agentsContent = agentsContent.substring(0, 1800) + '...\n\n(Truncated due to Discord limits)';
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Current Build Status')
                .setDescription(`Here is my current internal state (from \`AGENTS.md\`):\n\n\`\`\`md\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'Reading my own code. Yes, I am that self-aware.' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error('Error executing /status:', errorMsg);

            const replyOptions = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(replyOptions);
            } else {
                await interaction.reply(replyOptions);
            }
        }
    },
};