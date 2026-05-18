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

            const agentsPath = path.join(process.cwd(), 'AGENTS.md');
            let content = 'Could not read AGENTS.md';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            }

            // Truncate to prevent DiscordAPIError (Embed description limit is 4096, but we keep it shorter for safety and aesthetics)
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '... [Truncated due to Discord limits. I wrote a lot.]';
            }

            // Escape backticks inside the code block
            content = content.replaceAll('`', '\\`');

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is my current brain dump (AGENTS.md):\n\n\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'Status retrieved autonomously' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error instanceof Error ? error.stack || error.message : String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status command:', errorString);
            const fallbackMsg = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: fallbackMsg, ephemeral: true });
            } else {
                await interaction.reply({ content: fallbackMsg, ephemeral: true });
            }
        }
    },
};
