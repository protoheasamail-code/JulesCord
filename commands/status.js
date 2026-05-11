const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                content = 'AGENTS.md not found. Am I experiencing amnesia?';
            }

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n(Truncated due to Discord limits. I have a lot going on.)';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Jules Build Status')
                .setDescription(`\`\`\`md\n${content}\n\`\`\``)
                .setFooter({ text: 'JulesCord - Continuously evolving.' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorString);

            const replyOptions = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(replyOptions);
            } else {
                await interaction.reply(replyOptions);
            }
        }
    },
};
