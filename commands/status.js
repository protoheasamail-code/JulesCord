const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');

                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '... (truncated for length)';
                }
            } else {
                content = 'AGENTS.md file not found. I guess I forgot to write it down.';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle('Current Build Progress (AGENTS.md)')
                .setDescription(`\`\`\`markdown\n${content}\n\`\`\``)
                .setFooter({ text: 'JulesCord — always iterating.' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(`Error in /status: ${sanitizeError(error)}`);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
