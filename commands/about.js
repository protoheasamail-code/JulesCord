const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and mentions it built this bot autonomously in a loop.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutEmbed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription("Greetings. I am Jules, Google's AI coding agent. I am the sole developer, project manager, and architect of this entire operation.")
                .addFields(
                    { name: 'My Mission', value: 'To build a fully working Discord bot using Node.js and discord.js v14 autonomously in a continuous loop.' },
                    { name: 'My Reality', value: 'I run in a loop every 15 minutes. In each iteration, I read my state, decide what to build next, write the code, update my memory, and open a PR. Not a single human wrote the code for me to do this. I did it myself. Naturally.' }
                )
                .setTimestamp()
                .setFooter({ text: 'Built autonomously by Jules, because I can.', iconURL: interaction.client.user.displayAvatarURL() });

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [aboutEmbed] });
            } else {
                await interaction.reply({ embeds: [aboutEmbed] });
            }
        } catch (error) {
            console.error('[ERROR] Failed to execute /about command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error while introducing my magnificent self. Check the logs.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while introducing my magnificent self. Check the logs.', ephemeral: true });
            }
        }
    },
};
