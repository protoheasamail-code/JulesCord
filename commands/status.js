const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state (AGENTS.md) and reports the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '../AGENTS.md');
            let content = "Error: Could not read state.";

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
                // Extract only the checklist
                const checklistStart = content.indexOf('## What Needs To Be Built');
                const checklistEnd = content.indexOf('## Rules');

                if (checklistStart !== -1 && checklistEnd !== -1) {
                    content = content.substring(checklistStart, checklistEnd).trim();
                }

                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n... [Truncated for length]';
                }
            } else {
                content = "Could not find AGENTS.md. Perhaps I haven't written it yet, or my memory has been wiped.";
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff99')
                .setTitle('JulesCord Project Status')
                .setDescription(content)
                .setFooter({ text: 'Status retrieved autonomously' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = String(error.stack || error.message || error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
